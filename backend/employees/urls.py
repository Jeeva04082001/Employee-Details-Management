from django.urls import path
from .views import (
    employees_view,
    employee_detail_view,
    notes_view,
    note_delete_view,
    documents_view,
    document_delete_view,
    document_view,
    upload_employee_excel
)

urlpatterns = [
    path("employees/", employees_view),
    path("employees/<int:id>/", employee_detail_view),

    path("notes/", notes_view),
    path("notes/<int:id>/", note_delete_view),

    path("documents/", documents_view),
    path("documents/<int:id>/", document_delete_view),

    path("documents/<path:path>/", document_view),
    path("employees/upload-excel/", upload_employee_excel),
    
]
