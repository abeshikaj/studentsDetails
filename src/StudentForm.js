import React,{ useState,useEffect} from "react";
import axios from "axios"

function StudentForm(){
    const[formData, setFormData] =useState({
        student_name:"",
        index_number:"",
        degree_program:"",
        gpa:"",
        description:"",

    });
    const [students, setStudents] = useState([]);

    //handle input changes
    const handleChange = (e) =>{
        setFormData({...formData,[e.target.name]: e.target.value}) ;
    };

    //Submit Data to flask
  const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/students/add",formData);
            alert("Student  added suscussfully")
        }
        catch (error) {
            alert("Error adding student");
        }
    }

    //fetch student from flask
   const fetchStudents = async ()=> {
        const res = await axios.get("http://localhost:5000/students/all");
        setStudents(res.data);
    } ;

    useEffect(() => {
        fetchStudents();

    }, []);

    //view details for selected student
    const [selectedStudent, setSelectedStudent] = useState(null); // selected student will store the student object when details clicked

    //delete student when click delete permanently
    const deleteStudent = async (id) => {
        try{
            await axios.delete(`http://localhost:5000/students/delete/${id}`);
            alert("Student deleted successfully");// show success message if deleted successfully
            fetchStudents(); // refresh the student list after deletion
        }
        catch (error) {
            alert("Error deleting student"); // if wrong id or server error
        }
    }



    return (
        <div>
           <h2>Student Form</h2>
           <form onSubmit ={handleSubmit}> 
           
            <input 
            name = "student_name"
            placeholder="Student Name"
            value={formData.student_name}
            onChange={handleChange}
            required
            classsName="form_controll"
            />
            <input
            name = "index_number"
            placeholder="Index Number"
            value={formData.index_number}
            onChange={handleChange}
            required
            classsName="form_controll"
            />
            <input
            name = "degree_program"
            placeholder="Degree Program"
            value={formData.degree_program} 
            onChange={handleChange}
            required
            classsName="form_controll"
            />
            <input
            name = "gpa"
            placeholder="GPA"
            value={formData.gpa}
            onChange={handleChange}
            required
            classsName="form_controll"
            />
            <textarea
            name = "description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            classsName="form_controll"></textarea>
            
            <button type="submit" style={{background:"green",color:"white"}}>Submit</button>
            </form> 

            <div>
               <h2>Student List</h2> 
               <table>
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Index Number</th>
                        <th>Degree Program</th>
                        <th>GPA</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.student_name}</td>
                            <td>{student.index_number}</td>
                            <td>{student.degree_program}</td>
                            <td>{student.gpa}</td>
                            <td>{student.description}</td>
                            <td>
                                <button style={{background:"blue",color:"white"}} onClick={() =>setSelectedStudent(student)}>Details</button>
                                <button style={{background:"red",color:"white"}}>Delete</button>
                                </td> </tr>
                    ))}

                </tbody>
                </table>
                </div>

                <div>
                    <button style={{background:"orange",color:"white"}} >deleted list</button>
                    <button style={{background:"yellow",color:"white"}} onClick={fetchStudents}>refresh</button>
                </div>
<div>{selectedStudent && (
  <div style={{ border: "1px solid gray", padding: "10px", marginTop: "20px" }}>
    <h3>Student Details</h3>
    <p><strong>Name:</strong> {selectedStudent.student_name}</p>
    <p><strong>Index Number:</strong> {selectedStudent.index_number}</p>
    <p><strong>Degree Program:</strong> {selectedStudent.degree_program}</p>
    <p><strong>GPA:</strong> {selectedStudent.gpa}</p>
    <p><strong>Description:</strong> {selectedStudent.description}</p>
    <button style={{background:"pink",color:"white"}} onClick={() => setSelectedStudent(null)}>Close</button>
        <button style={{background:"red",color:"white"}} onClick={() => deleteStudent(selectedStudent.id)}>delete permenently</button>
  </div>
)}
</div>

          </div>       
    )

    }
export default StudentForm;

