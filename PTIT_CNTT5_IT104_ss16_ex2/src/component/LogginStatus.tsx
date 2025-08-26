import { Component } from "react";

interface State {
  isLoggedIn: boolean;
}
export default class LogginStatus extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }
  toogle = () => {
    this.setState((prevState) => ({
      isLoggedIn: !prevState.isLoggedIn,
    }));
  };
  render() {
    const { isLoggedIn } = this.state;
    return (
      <div
        style={{
          backgroundColor: "rgba(251, 251, 251, 1)",
          width: "300px",
          textAlign: "center",
          borderRadius: "5px",
        }}
      >
        <h2 style={{ marginTop: "60px" }}>
          {isLoggedIn ? "Xin chào, User!" : "Vui lòng đăng nhập."}
        </h2>
        <button
          onClick={this.toogle}
          style={{
            width: "100px",
            height: "40px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "blue",
            color:"white"
          }}
        >
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}
