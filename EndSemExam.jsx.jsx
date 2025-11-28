// pages/index.js

export default function DepartmentPage({ dept }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>{dept.name} Department</h1>

      <section style={styles.section}>
        <h2>📘 Department Details</h2>
        <p>{dept.description}</p>
      </section>

      <section style={styles.section}>
        <h2>👨‍🏫 Faculty Members</h2>
        <ul>
          {dept.faculty.map((f, index) => (
            <li key={index}>{f}</li>
          ))}
        </ul>
      </section>

      <section style={styles.section}>
        <h2>📞 Contact Info</h2>
        <p><b>Email:</b> {dept.contact.email}</p>
        <p><b>Phone:</b> {dept.contact.phone}</p>
      </section>
    </div>
  );
}

export async function getStaticProps() {
  // Static data fetched at BUILD time
  const dept = {
    name: "Computer Science",
    description:
      "The CSE department at KLU University focuses on high-quality education in computing, AI, and software development.",
    faculty: ["Dr. Raman", "Prof. Anita", "Dr. Suresh", "Prof. Kavya"],
    contact: {
      email: "cse@klu.edu",
      phone: "+91 98765 43210",
    },
  };

  return {
    props: { dept }, // passed to the component
  };
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial",
    lineHeight: "1.6",
  },
  heading: {
    fontSize: "32px",
    textAlign: "center",
  },
  section: {
    background: "#f0f0f0",
    padding: "15px",
    borderRadius: "8px",
    margin: "20px 0",
  },
};
