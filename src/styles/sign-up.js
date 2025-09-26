import styled from "styled-components";

export const Sign = styled.div`
  .box-color {
    background-color: white;
    /* box-shadow: 1px black; */
    border-radius: 2%;
    padding: 3rem;
  }
  h2 {
    text-align: center;
  }
  .sign-up {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: whitesmoke;
  }
  .name {
    margin: 20px 5px;
  }
  #email {
    margin-top: 6px;
    width: 100%;
    height: 1.5rem;
  }
  .err-msg {
    color: red;
  }
`;
