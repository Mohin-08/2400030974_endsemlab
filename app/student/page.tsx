import Image from "next/image";

export default function Student() {
  // JSON object
  const student = {
    name: "Meowhin",
    roll: "23A91A05G5",
    department: "CSE",
    image: "/profile.jpg"   
  };

  return (
    <div style={{
      maxWidth: "350px",
      margin: "40px auto",
      padding: "20px",
      textAlign: "center",
      border: "1px solid #ccc",
      borderRadius: "10px"
    }}>
      
      <Image 
        src={student.image}
        width={150}
        height={150}
        alt="Profile Image"
        style={{ borderRadius: "50%" }}
      />

      <h2>{student.name}</h2>
      <p><b>Roll Number:</b> {student.roll}</p>
      <p><b>Department:</b> {student.department}</p>
    </div>
  );
}
