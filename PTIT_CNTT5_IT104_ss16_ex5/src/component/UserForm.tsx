import { Component } from "react";

interface State {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
}

export default class UserForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "name") {
      this.setState({ name: value });
    } else if (name === "email") {
      this.setState({ email: value });
    } else if (name === "age") {
      this.setState({ age: value });
    }
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { email, age } = this.state;
    if (!email.includes("@")) {
      this.setState({ error: "Email không hợp lệ", submitted: false });
      return;
    }
    if (Number(age) < 0) {
      this.setState({ error: "Tuổi không được âm", submitted: false });
      return;
    }
    this.setState({ error: "", submitted: true });
  };

  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    });
  };

  render() {
    const { name, email, age, error, submitted } = this.state;
    return (
      <div
        style={{
          width: "400px",
          margin: "auto",
          height: "auto",
          padding: "30px",
          backgroundColor: "white",
          borderRadius: "5px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Nhập thông tin người dùng</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Họ tên"
            value={name}
            onChange={this.handleChange}
            style={{
              display: "block",
              margin: "8px 0",
              padding: "8px",
              width: "100%",
              backgroundColor: "cyan",
              border: "none",
            }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
            style={{
              display: "block",
              margin: "8px 0",
              padding: "8px",
              width: "100%",
              backgroundColor: "cyan",
              border: "none",
            }}
          />
          <input
            type="number"
            name="age"
            placeholder="Tuổi"
            value={age}
            onChange={this.handleChange}
            style={{
              display: "block",
              margin: "8px 0",
              padding: "8px",
              width: "100%",
              backgroundColor: "cyan",
              border: "none",
            }}
          />
          <div style={{display:"flex", justifyContent:"space-between"}}>
            <button type="submit" style={{width:"60px", height:"30px", backgroundColor:"blue", color:"white", border:"none", borderRadius:"5px"}}>
            Gửi
          </button>
          <button type="button" onClick={this.handleReset} style={{width:"100px", height:"30px", backgroundColor:"blue", color:"white", border:"none", borderRadius:"5px"}}>
            Xóa tất cả
          </button>
          </div>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {submitted && !error && (
          <div
            style={{
              marginTop: "20px",
              padding: "10px",
              border: "1px solid #ccc",
              background: "#f0f8ff",
            }}
          >
            <h3>Thông tin đã nhập:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}
