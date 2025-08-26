import { Component } from 'react';

interface State {
  isDarkMode: boolean;
}
export default class ThemeSwitcher extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      isDarkMode: false,
    };
  }

  toggleDark = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };

  render() {
    const { isDarkMode } = this.state;
    const styles = {
      light: {
        backgroundColor: "#ffffff",
        color: "#000000",
        paddingTop: "50px",
      },
      dark: {
        backgroundColor: "#222222",
        color: "#ffffff",
        paddingTop: "50px",
        height:"750px",
      },
    };
    return (
      <div style={isDarkMode ? styles.dark : styles.light}>
        <h1>{isDarkMode ? "🌙 Chế độ Tối đang bật" :  "☀️ Chế độ Sáng đang bật"}</h1>
        <button onClick={this.toggleDark} style={{backgroundColor:"blue", color:"white", border:"none", borderRadius:"5px", height:"30px"}}>Chuyển theme</button>
      </div>
    );
  }
}