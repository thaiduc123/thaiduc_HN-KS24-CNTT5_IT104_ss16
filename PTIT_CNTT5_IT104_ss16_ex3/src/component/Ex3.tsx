import { Component } from "react";

export default class Ex3 extends Component {
  render() {
    return (
      <div
        style={{
          backgroundColor: "rgb(0, 0, 50)",
          color: "white",
          display: "flex",
          justifyContent: "space-evenly",
        }}
      >
        <p
          style={{
            backgroundColor: "rgb(0, 0, 255)",
            height: "30px",
            width: "80px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Primary
        </p>
        <p
          style={{
            backgroundColor: "rgba(112, 112, 112, 1)",
            height: "30px",
            width: "100px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Secondary
        </p>
        <p
          style={{
            backgroundColor: "rgba(0, 168, 11, 1)",
            height: "30px",
            width: "80px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Success
        </p>
        <p
          style={{
            backgroundColor: "rgba(255, 153, 0, 1)",
            height: "30px",
            width: "80px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
          }}
        >
          Warning
        </p>
        <p
          style={{
            backgroundColor: "rgba(255, 0, 0, 1)",
            height: "30px",
            width: "80px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
          }}
        >
          Danger
        </p>
        <p
          style={{
            backgroundColor: "rgba(0, 217, 255, 1)",
            height: "30px",
            width: "80px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
          }}
        >
          Info
        </p>
        <p
          style={{
            backgroundColor: "rgba(255, 255, 255, 1)",
            height: "30px",
            width: "80px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "black",
          }}
        >
          Light
        </p>
        <p
          style={{
            backgroundColor: "rgba(0, 0, 0, 1)",
            height: "30px",
            width: "80px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Dark
        </p>
        <a href="">
          <p
            style={{
              height: "30px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color:"lightblue"
            }}
          >
            Link
          </p>
        </a>
      </div>
    );
  }
}
