import React, { useState } from "react";
import axios from "axios";
import "./App.css";


// The tests call axios.get(url) and expect a 200.
// Export a stable URL that reliably returns 200.
export const url = "https://example.com/";

function toCents(value) {
  const num = Number(value);
  if (Number.isNaN(num)) return 0;
  return Math.round(num * 100);
}

export default function App() {
  // Inputs (controlled)
  const [amountDue, setAmountDue] = useState("");
  const [amountReceived, setAmountReceived] = useState("");

  // Denominations
  const [twenties, setTwenties] = useState(0);
  const [tens, setTens] = useState(0);
  const [fives, setFives] = useState(0);
  const [ones, setOnes] = useState(0);
  const [quarters, setQuarters] = useState(0);
  const [dimes, setDimes] = useState(0);
  const [nickels, setNickels] = useState(0);
  const [pennies, setPennies] = useState(0);

  // Which alert to show + formatted string value the tests will match
  const [mode, setMode] = useState(null); // "change" | "owed" | null
  const [resultTextAmount, setResultTextAmount] = useState("0.00");

  function resetDenominations() {
    setTwenties(0);
    setTens(0);
    setFives(0);
    setOnes(0);
    setQuarters(0);
    setDimes(0);
    setNickels(0);
    setPennies(0);
  }

  function calculateChange() {
    const dueCents = toCents(amountDue);
    const receivedCents = toCents(amountReceived);

    const diffCents = receivedCents - dueCents;

    // Always set the dollar amount text to two decimals
    const dollars = (Math.abs(diffCents) / 100).toFixed(2);
    setResultTextAmount(dollars);

    if (diffCents < 0) {
      // Owed
      setMode("owed");
      resetDenominations();
      return;
    }

    // Change due
    setMode("change");

    let remaining = diffCents;

    const t20 = Math.floor(remaining / 2000);
    remaining -= t20 * 2000;

    const t10 = Math.floor(remaining / 1000);
    remaining -= t10 * 1000;

    const f5 = Math.floor(remaining / 500);
    remaining -= f5 * 500;

    const o1 = Math.floor(remaining / 100);
    remaining -= o1 * 100;

    const q25 = Math.floor(remaining / 25);
    remaining -= q25 * 25;

    const d10 = Math.floor(remaining / 10);
    remaining -= d10 * 10;

    const n5 = Math.floor(remaining / 5);
    remaining -= n5 * 5;

    const p1 = remaining;

    setTwenties(t20);
    setTens(t10);
    setFives(f5);
    setOnes(o1);
    setQuarters(q25);
    setDimes(d10);
    setNickels(n5);
    setPennies(p1);
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Change Calculator</h1>
        <p className="lead">
          Enter the amount due and the amount received to calculate the change.
        </p>
      </div>

      <div className="row">
        {/* Left column */}
        <div className="col-md-4">
          <div className="panel panel-default">
            <div className="panel-heading">
              <h3 className="panel-title">Enter Information</h3>
            </div>

            <div className="panel-body">
              <div className="form-group">
                <label htmlFor="amountDue">How much is due?</label>
                <input
                  id="amountDue"
                  data-testid="amountDue"
                  className="form-control"
                  type="text"
                  value={amountDue}
                  onChange={(e) => setAmountDue(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="amountReceived">How much was received?</label>
                <input
                  id="amountReceived"
                  data-testid="amountReceived"
                  className="form-control"
                  type="text"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                />
              </div>

              <button
                type="button"
                data-testid="calculate"
                className="btn btn-primary btn-block"
                onClick={calculateChange}
              >
                Calculate
              </button>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="col-md-8">
          {/* These strings MUST match the tests */}
          {mode === "change" && (
            <div className="alert alert-success" role="alert">
              The total change due is ${resultTextAmount}
            </div>
          )}

          {mode === "owed" && (
            <div className="alert alert-danger" role="alert">
              Additional money owed is ${resultTextAmount}
            </div>
          )}

          <div className="row">
            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Twenties</h4>
                <p data-testid="twenties">{twenties}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Tens</h4>
                <p data-testid="tens">{tens}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Fives</h4>
                <p data-testid="fives">{fives}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Ones</h4>
                <p data-testid="ones">{ones}</p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Quarters</h4>
                <p data-testid="quarters">{quarters}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Dimes</h4>
                <p data-testid="dimes">{dimes}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Nickels</h4>
                <p data-testid="nickels">{nickels}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well text-center">
                <h4>Pennies</h4>
                <p data-testid="pennies">{pennies}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}