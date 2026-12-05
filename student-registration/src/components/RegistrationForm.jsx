import { useState } from "react";
import StudentDetails from "./StudentDetails";


function RegistrationForm(){
    const initialData = {
        fullName : "",
        email : "",
        mobile : "",
        password : "",
        confirmPassword : "",
        gender : "",
        course : "",
        address : ""
    }

    const [formData, setFormData] = useState(initialData);
    const [student, setStudent] = useState(null);
    const [error, setError] = useState("");


    function handleChange(e){
        const {name, value} = e.target;

        setFormData({
            ...formData,
            [name]:value
        })
    }

    function handleSubmit(e){
        e.preventDefault();

        if(formData.password !== formData.confirmPassword){
            setError("Passwords do not matched!");
            return;
        }

            setError("")
            setStudent(formData);
        
    }

    function handleReset(){
        setFormData(initialData);
        setStudent(null);
        setError("");
    }



    return(
        <div className="container">
          <h1>Student Registration</h1>
          <p>Fill the form to register</p>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input type="text" name="fullName" value={formData.fullName} placeholder="Enter your name" required onChange={handleChange}/>

            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} placeholder="Enter your email" required onChange={handleChange}/>

            <label>Mobile Number</label>
            <input type="tel" name="mobile" value={formData.mobile} placeholder="Enter your mobile number" required onChange={handleChange}/>

            <label>Password</label>
            <input type="password" name="password" value={formData.password} placeholder="Enter password" required onChange={handleChange}/>

            <label>Confirm Password</label>
            <input type="password" name="confirmPassword" value={formData.confirmPassword} placeholder="Confirm Password" required onChange={handleChange}/>

            <label>Gender</label>
            <select name="gender" value={formData.gender} required onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select>
            <label>Course Selection</label>

            <select name="course" value={formData.course} onChange={handleChange} required>
                <option value="">Select Course</option>
                <option value="MERN Stack">MERN Stack</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="Data Science">Data Science</option>
            </select>


        


            <label>Address</label>
            <textarea name="address" value={FormData.address} placeholder="Enter your address" required onChange={handleChange}/>

            {error && <p className="error">{error}</p>}

            <div className="buttons">
                <button type="submit" >Register</button>
                <button type="button" className="reset" onClick={handleReset}>reset</button>

            </div>
          </form>
          {student && (
            <>
                <h2 className="success">Registration Successful!</h2>
                <StudentDetails student={student}/>
            </>
          )}
        </div>
    )
}

export default RegistrationForm;