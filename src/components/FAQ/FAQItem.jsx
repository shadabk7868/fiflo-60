import { Component, createRef } from "react";

export default class FAQItem extends Component {
  constructor(props) {
    super(props);
    this.contentRef = createRef();
  }

  render() {
    const isOpen = this.props.activeIndex === this.props.index;

    return (
      <div style={itemStyle}>
        <div
          style={questionStyle}
          onClick={() => this.props.toggle(this.props.index)}
        >
          <span>{this.props.question}</span>

          <span
            style={{
              ...arrowStyle,
              transform: isOpen ? "rotate(0deg)" : "rotate(0deg)"
            }}
          >
            ▼
          </span>
        </div>

        <div
          style={{
            ...answerWrapper,
            maxHeight: isOpen
              ? `${this.contentRef.current?.scrollHeight}px`
              : "0px"
          }}
        >
          <div  ref={this.contentRef} style={answerStyle}>
            {this.props.answer}
          </div>
        </div>
      </div>
    );
  }
}

/* STYLES  */

const itemStyle = {
  width: "100%",
  borderBottom: "1px solid #333",
  borderBottom:"1px solid #fff"
};

const questionStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 0",
  cursor: "pointer",
  fontSize: "18px",
  color: "#fff"
};

const arrowStyle = {
  transition: "transform 0.5s ease"
};

const answerWrapper = {
  overflow: "hidden",
  transition: "max-height 0.5s ease"
};

const answerStyle = {
  padding: "10px 0 20px",
  color: "#ccc",
  borderBottom: '4px solid #fff'
};

