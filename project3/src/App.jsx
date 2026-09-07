////import { useState } from 'react'
////import reactLogo from './assets/react.svg'
////import viteLogo from './assets/vite.svg'
////import heroImg from './assets/hero.png'
////import './App.css'
////
////function App() {
////  const [count, setCount] = useState(0)
////
////  return (
////    <>
////      <section id="center">
////        <div className="hero">
////          <img src={heroImg} className="base" width="170" height="179" alt="" />
////          <img src={reactLogo} className="framework" alt="React logo" />
////          <img src={viteLogo} className="vite" alt="Vite logo" />
////        </div>
////        <div>
////          <h1>Get started</h1>
////          <p>
////            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
////          </p>
////        </div>
////        <button
////          type="button"
////          className="counter"
////          onClick={() => setCount((count) => count + 1)}
////        >
////          Count is {count}
////        </button>
////      </section>
////
////      <div className="ticks"></div>
////
////      <section id="next-steps">
////        <div id="docs">
////          <svg className="icon" role="presentation" aria-hidden="true">
////            <use href="/icons.svg#documentation-icon"></use>
////          </svg>
////          <h2>Documentation</h2>
////          <p>Your questions, answered</p>
////          <ul>
////            <li>
////              <a href="https://vite.dev/" target="_blank">
////                <img className="logo" src={viteLogo} alt="" />
////                Explore Vite
////              </a>
////            </li>
////            <li>
////              <a href="https://react.dev/" target="_blank">
////                <img className="button-icon" src={reactLogo} alt="" />
////                Learn more
////              </a>
////            </li>
////          </ul>
////        </div>
////        <div id="social">
////          <svg className="icon" role="presentation" aria-hidden="true">
////            <use href="/icons.svg#social-icon"></use>
////          </svg>
////          <h2>Connect with us</h2>
////          <p>Join the Vite community</p>
////          <ul>
////            <li>
////              <a href="https://github.com/vitejs/vite" target="_blank">
////                <svg
////                  className="button-icon"
////                  role="presentation"
////                  aria-hidden="true"
////                >
////                  <use href="/icons.svg#github-icon"></use>
////                </svg>
////                GitHub
////              </a>
////            </li>
////            <li>
////              <a href="https://chat.vite.dev/" target="_blank">
////                <svg
////                  className="button-icon"
////                  role="presentation"
////                  aria-hidden="true"
////                >
////                  <use href="/icons.svg#discord-icon"></use>
////                </svg>
////                Discord
////              </a>
////            </li>
////            <li>
////              <a href="https://x.com/vite_js" target="_blank">
////                <svg
////                  className="button-icon"
////                  role="presentation"
////                  aria-hidden="true"
////                >
////                  <use href="/icons.svg#x-icon"></use>
////                </svg>
////                X.com
////              </a>
////            </li>
////            <li>
////              <a href="https://bsky.app/profile/vite.dev" target="_blank">
////                <svg
////                  className="button-icon"
////                  role="presentation"
////                  aria-hidden="true"
////                >
////                  <use href="/icons.svg#bluesky-icon"></use>
////                </svg>
////                Bluesky
////              </a>
////            </li>
////          </ul>
////        </div>
////      </section>
////
////      <div className="ticks"></div>
////      <section id="spacer"></section>
////    </>
////  )
////}
////
////export default App
//
//
import React from "react";

function add(a, b) {
  return a + b;
}

function Welcome() {
  return <h2>Welcome to React Component</h2>;
}

function Info() {
  return (
    <div>
      <h3>What is a Component?</h3>
      <p>A component is a reusable piece of UI in React.</p>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: "28px", fontFamily: "Arial" }}>
      <Welcome />
      <Info />

      <h3>How to use Component?</h3>
      <p>Use component like HTML tag: &lt;Welcome /&gt;</p>

      <h3>Difference between Function and Component</h3>
      <p>Normal function result: {add(10, 20)}</p>

      <h3>Interview Question</h3>
      <p>Q: What is a React Component?</p>
      <p>A: A reusable UI block written as a function or class.</p>
    </div>
  );
}

export default App;

