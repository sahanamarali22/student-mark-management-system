# Student Mark Management System

https://studentmarksmanegment-production-8dcf0ad1.up.railway.app/



A full-stack mini-project using Java 17, Spring Boot, Spring Data JPA, H2 Database, HTML5, Bootstrap 5 and Vanilla JavaScript.

## Features
- Complete CRUD: add, view, update and delete student marks.
- Required REST endpoints under `/api/v1/marks`.
- Threshold, subject-wise and top-N reports.
- Server-side validation: student name and subject required; marks from 0 to 100; exam date required.
- Dashboard statistics: total records, average marks, distinctions and pass rate.
- Grade classification, search, grade filter and CSV export.
- Responsive UI served by Spring Boot from `src/main/resources/static`.

## Requirements
- JDK 17 or later
- Eclipse IDE with Spring Tools / Spring Tools 4
- Internet connection for first Maven dependency download and Bootstrap CDN

## 1. Database (H2 - nothing to install)
The project uses the embedded **H2 database**. No MySQL, no username/password setup and no database creation are needed.
Data is stored in a local `data/` folder inside the project, so records survive restarts.
To use a temporary in-memory database instead, set this in `application.properties`:

```properties
spring.datasource.url=jdbc:h2:mem:student_marks_db;DB_CLOSE_DELAY=-1
```

## 2. H2 console (view the data)
With the app running, open `http://localhost:8080/h2-console` and use:

| Field | Value |
|---|---|
| JDBC URL | `jdbc:h2:file:./data/student_marks_db` |
| User Name | `sa` |
| Password | *(leave empty)* |

## 3. Import into Eclipse
1. Extract the ZIP file to a normal folder (do not run it while still zipped).
2. Open Eclipse.
3. Choose **File → Import → Maven → Existing Maven Projects**.
4. Browse to the extracted `StudentMarkManagementSystem` folder.
5. Ensure `pom.xml` is selected, then click **Finish**.
6. Wait for Maven to download dependencies. If errors remain, right-click the project → **Maven → Update Project** → Finish.

## 4. Run the application
1. Open `StudentMarkManagementApplication.java`.
2. Right-click inside the file.
3. Choose **Run As → Spring Boot App** (or **Run As → Java Application**).
4. Wait until the Console shows that Tomcat started on port 8080 and the application started.

Open this in Chrome:

`http://localhost:8080/`

The frontend and REST API are served by the same Spring Boot application. You do not need a separate frontend server.

## 5. API endpoints

| Operation | Method | URL |
|---|---|---|
| Add mark | POST | `/api/v1/marks` |
| Display all | GET | `/api/v1/marks` |
| Get by ID | GET | `/api/v1/marks/{studentId}` |
| Update | PUT | `/api/v1/marks/{studentId}` |
| Delete | DELETE | `/api/v1/marks/{studentId}` |
| Threshold report | GET | `/api/v1/marks/reports/threshold?minMarks=60` |
| Subject report | GET | `/api/v1/marks/reports/subject?subject=Java` |
| Top scorers | GET | `/api/v1/marks/reports/top?limit=5` |

### Example POST JSON
```json
{
  "studentName": "Asha Kumar",
  "subject": "Java",
  "marks": 86,
  "examDate": "2026-11-20"
}
```

For PUT, send the same JSON body to `/api/v1/marks/{studentId}`. Do not include `studentId` in the request body.

## 6. Database table
Hibernate creates the `StudentMarks` table automatically because `spring.jpa.hibernate.ddl-auto=update` is configured. The table has:
- `StudentID` INT, primary key, auto-increment
- `StudentName` VARCHAR(100), NOT NULL
- `Subject` VARCHAR(50), NOT NULL
- `Marks` INT, NOT NULL
- `ExamDate` DATE, NOT NULL

Check it in the H2 console:

```sql
SELECT * FROM STUDENT_MARKS;
```

(Spring Boot maps `StudentMarks` to the table name `STUDENT_MARKS` in H2.)

## Troubleshooting
- **Database locked / "file is locked" error**: another copy of the app is still running. Stop it, then start again.
- **Port 8080 already in use**: stop the other application using port 8080, or change `server.port` in `application.properties`.
- **Maven dependency errors**: ensure internet access, then right-click project → Maven → Update Project.
- **Frontend loads but API errors**: check the Eclipse Console and check the Eclipse Console for errors.

## Before your lab evaluation
- Add a few records through the UI.
- Test editing and deleting a record.
- Test all three reports.
- Verify rows using `SELECT * FROM STUDENT_MARKS;` in the H2 console.
- Capture screenshots of the dashboard, reports, API responses and H2 table.



OUTPUT:

<img width="1366" height="733" alt="op1" src="https://github.com/user-attachments/assets/1683aeb3-fffd-4813-9e7c-bcd54ed4aca7" />


<img width="1039" height="489" alt="op2" src="https://github.com/user-attachments/assets/a2d55938-39ec-4cc5-8273-51bcabb232a6" />



<img width="1057" height="603" alt="op3" src="https://github.com/user-attachments/assets/fe9069e9-0d47-4947-a2ff-39da6bbe9695" />


<img width="1361" height="654" alt="op4" src="https://github.com/user-attachments/assets/fe7a5e31-c686-4309-9b70-8c4a3a5ddbb8" />



<img width="1351" height="648" alt="op5" src="https://github.com/user-attachments/assets/fded408b-0847-47f7-8922-71e42a139b5e" />



