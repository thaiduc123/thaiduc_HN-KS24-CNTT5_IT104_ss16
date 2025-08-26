import { Component } from "react";

export default class SubjectList extends Component {
  render() {
    const subjects = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];
    return (
      <div style={{ backgroundColor: "black", color: "white" }}>
        <h2 style={{ marginLeft: "40px" }}>Danh sách môn học:</h2>
        <ul>
          {subjects.map((subject, index) => (
            <li
              key={index}
              style={{
                backgroundColor: "#a7ffff",
                color: "blue",
                width: "200px",
                listStyle: "none",
                marginBottom: "10px",
                height: "30px",
                borderRadius: "5px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {subject}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
