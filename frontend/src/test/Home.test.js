import React from "react";

import { render, screen } from "@testing-library/react";
// import "@testing-library/jest-dom/extend-expect";
import "@testing-library/jest-dom";

import Hero from "../landing_page/home/Hero";

//test suite
describe("Hero Component", () => {
  test("test on renders image", () => {
    render(<Hero />);
    const heroImage = screen.getByAltText("Hero Img");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/homeHero.png");
  });

  test("test on renders signup button", () => {
    render(<Hero />);
    const signupButton = screen.getByRole("button", { name: /signup now/i });
    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveClass("btn-primary"); // Agar bootstrap use kar rahe hain
  });

  test("para class test" , ()=>{
    render (<Hero />);
    const para = screen.getByText(/Online platforms to invest in stocks , derivatives , mutual funds, and more/i);
    expect(para).toBeInTheDocument();
    expect(para).toHaveClass("para");
  })
});
