function studentDetails({student}){
    return(
        <div className="details">
        <h2>Student Details</h2>

        <p><strong>Name:</strong>{student.fullName}</p>
        <p><strong>Email:</strong>{student.email}</p>
        <p><strong>Mobile:</strong>{student.mobile}</p>
        <p><strong>Gender:</strong>{student.gender}</p>
        <p><strong>Course:</strong>{student.course}</p>
        <p><strong>Address:</strong>{student.address}</p>


        </div>
    );
}

export default studentDetails;