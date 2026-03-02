import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Employee, EmployeeNote, EmployeeDocument
from datetime import datetime
from django.http import FileResponse, Http404
from django.views.decorators.clickjacking import xframe_options_exempt
from django.conf import settings
import os
import pandas as pd




@csrf_exempt
def employees_view(request):
    if request.method == "GET":
        employees = []

        for emp in Employee.objects.all():
            print(emp,'emp---')
            # get latest uploaded document (if any)
            doc = (
                EmployeeDocument.objects
                .filter(employee=emp)
                .order_by("-id")
                .first()
            )
            print(doc,'doc----')

            employees.append({
                "id": emp.id,
                "emp_id": emp.emp_id,
                "name": emp.name,
                "contact": emp.contact,
                "designation": emp.designation,
                "document_type": emp.document_type,
                "dob": emp.dob,
                "join_date": emp.join_date,

                # ✅ IMPORTANT
                "document_url": doc.file.url if doc else None,
                "document_id": doc.id if doc else None
            })

        return JsonResponse(employees, safe=False)

    if request.method == "POST":
        data = json.loads(request.body)

        emp = Employee.objects.create(
            emp_id=data["emp_id"],
            name=data["name"],
            contact=data["contact"],
            designation=data["designation"],
            document_type=data["document_type"],
            dob=data["dob"],
            join_date=data["join_date"],
        )

        return JsonResponse(
            {"message": "Employee created", "id": emp.id}
        )



@csrf_exempt
def employee_detail_view(request, id):
    try:
        emp = Employee.objects.get(id=id)
    except Employee.DoesNotExist:
        return JsonResponse({"error": "Not found"}, status=404)

    if request.method == "PUT":
        data = json.loads(request.body)
        emp_id = data.get("emp_id")
        name = data.get("name")
        dob = data.get("dob")
        contact = data.get("contact")
        designation = data.get("designation")
        document_type = data.get("document_type")
        join_date = data.get("join_date")


        dob = datetime.strptime(dob, "%Y-%m-%d").date()
        join_date = datetime.strptime(join_date, "%Y-%m-%d").date()

        emp.emp_id = emp_id
        emp.name = name
        emp.dob = dob
        emp.contact = contact
        emp.designation = designation
        emp.document_type = document_type
        emp.join_date = join_date
        emp.save()
        return JsonResponse({"message": "Employee updated"})

    if request.method == "DELETE":
        emp.delete()
        return JsonResponse({"message": "Employee deleted"})


@csrf_exempt
def notes_view(request):
    if request.method == "GET":
        employee_id = request.GET.get("employee")
        notes = list(
            EmployeeNote.objects
            .filter(employee_id=employee_id)
            .values()
        )
        return JsonResponse(notes, safe=False)

    if request.method == "POST":
        data = json.loads(request.body)
        EmployeeNote.objects.create(
            employee_id=data["employee"],
            text=data["text"]
        )
        return JsonResponse({"message": "Note added"})


@csrf_exempt
def note_delete_view(request, id):
    EmployeeNote.objects.filter(id=id).delete()
    return JsonResponse({"message": "Note deleted"})

@csrf_exempt
def documents_view(request):
    if request.method == "GET":
        employee_id = request.GET.get("employee")

        docs = list(
            EmployeeDocument.objects
            .filter(employee_id=employee_id)
            .values("id", "document_type", "file")
        )
        return JsonResponse(docs, safe=False)

    if request.method == "POST":
        employee_id = request.POST.get("employee")
        document_type = request.POST.get("document_type")
        file = request.FILES.get("file")

        if not employee_id or not document_type or not file:
            return JsonResponse(
                {"error": "Missing data"},
                status=400
            )

        # doc, created = EmployeeDocument.objects.update_or_create(
        #     employee_id=employee_id,
        #     document_type=document_type,
        #     defaults={"file": file}
        # )

        EmployeeDocument.objects.filter(
            employee_id=employee_id,
            document_type=document_type
        ).delete()

        EmployeeDocument.objects.create(
            employee_id=employee_id,
            document_type=document_type,
            file=file
        )



        return JsonResponse({
            "message": "Document uploaded",
            # "replaced": not created,
            "document_type": document_type
        })


@csrf_exempt
def document_delete_view(request, id):
    EmployeeDocument.objects.filter(id=id).delete()
    return JsonResponse({"message": "Document deleted"})



@xframe_options_exempt
def document_view(request, path):
    file_path = os.path.join(settings.MEDIA_ROOT, path)

    if not os.path.exists(file_path):
        raise Http404("File not found")

    response = FileResponse(
        open(file_path, "rb"),
        content_type="application/pdf"
    )

    # 👇 THIS is what allows inline PDF view
    response["Content-Disposition"] = "inline"

    return response




@csrf_exempt
def upload_employee_excel(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid method"}, status=405)

    file = request.FILES.get("file")
    if not file:
        return JsonResponse({"error": "No file uploaded"}, status=400)

    try:
        df = pd.read_excel(file)

        required_columns = [
            "emp_id",
            "name",
            "contact",
            "designation",
            "document_type",
            "dob",
            "join_date"
        ]

        for col in required_columns:
            if col not in df.columns:
                return JsonResponse(
                    {"error": f"Missing column: {col}"},
                    status=400
                )

        created = 0
        skipped = 0
        skipped_rows = []

        for index, row in df.iterrows():
            emp_id = str(row["emp_id"]).strip()

            # 🔥 DUPLICATE CHECK
            if Employee.objects.filter(emp_id=emp_id).exists():
                skipped += 1
                skipped_rows.append(emp_id)
                continue

            Employee.objects.create(
                emp_id=emp_id,
                name=row["name"],
                contact=str(row["contact"]),
                designation=row["designation"],
                document_type=row["document_type"],
                dob=row["dob"],
                join_date=row["join_date"],
            )
            created += 1

        return JsonResponse({
            "message": "Excel processed",
            "created": created,
            "skipped": skipped,
            "skipped_emp_ids": skipped_rows
        })

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)




# @csrf_exempt
# def upload_employee_excel(request):
#     if request.method != "POST":
#         return JsonResponse({"error": "Invalid method"}, status=405)

#     file = request.FILES.get("file")
#     if not file:
#         return JsonResponse({"error": "No file uploaded"}, status=400)

#     try:
#         df = pd.read_excel(file)

#         required_columns = [
#             "emp_id",
#             "name",
#             "contact",
#             "designation",
#             "document_type",
#             "dob",
#             "join_date"
#         ]

#         # 🔥 Validate columns
#         for col in required_columns:
#             if col not in df.columns:
#                 return JsonResponse(
#                     {"error": f"Missing column: {col}"},
#                     status=400
#                 )

#         created = 0

#         for _, row in df.iterrows():
#             Employee.objects.create(
#                 emp_id=row["emp_id"],
#                 name=row["name"],
#                 contact=row["contact"],
#                 designation=row["designation"],
#                 document_type=row["document_type"],
#                 dob=row["dob"],
#                 join_date=row["join_date"],
#             )
#             created += 1

#         return JsonResponse({
#             "message": "Employees uploaded successfully",
#             "count": created
#         })

#     except Exception as e:
#         return JsonResponse(
#             {"error": str(e)},
#             status=500
#         )








