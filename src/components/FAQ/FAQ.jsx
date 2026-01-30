import { Component } from "react";
import FAQItem from "./FAQItem";

export default class FAQ extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeIndex: null
    };
  }

  toggleFAQ = (index) => {
    this.setState({
      activeIndex: this.state.activeIndex === index ? null : index
    });
  };

  render() {
    return (
      <>

      <div className="container-fluid bg-dark text-light  p-5">
        <div className="row">
          <div className="col-4 p-4">
             <h2 style={headingStyle}>Frequently Asked Questions</h2>

                
          </div>
          <div className="col-8">
             <FAQItem
            index={0}
            question="What is Filo?"
            answer="This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow."
            activeIndex={this.state.activeIndex}
            toggle={this.toggleFAQ}
          />

          <FAQItem
            index={1}
            question="How does Fifilo work?"
            answer="This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow."
            activeIndex={this.state.activeIndex}
            toggle={this.toggleFAQ}
          />

          <FAQItem
            index={2}
            question="Is Fifilo free?"
            answer="This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow."
            activeIndex={this.state.activeIndex}
            toggle={this.toggleFAQ}
          />

          <FAQItem
            index={3}
            question="What is your ui/ux design process?"
            answer="This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow."
            activeIndex={this.state.activeIndex}
            toggle={this.toggleFAQ}
          />

          <FAQItem
            index={4}
            question="What tools do you use?"
            answer="This is the first item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the .accordion-body, though the transition does limit overflow."
            activeIndex={this.state.activeIndex}
            toggle={this.toggleFAQ}
          />

          </div>
        </div>
      </div>
        
         
      </>
    );
  }
}

/* STYLES */
const containerStyle = {
  width: "94%",
  backgroundColor: "#000",
  color: "#fff",
  padding: "40px 20px",
  margin:"50px",
  fontFamily: "Arial",
  borderRadius:"40px"
};

const headingStyle = {
  textAlign: "center",
  display:"flex",
  marginBottom: "30px"
};

