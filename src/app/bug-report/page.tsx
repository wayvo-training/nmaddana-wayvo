"use client"

import { useState } from "react"
import styles from "./bug-report.module.css"
import * as React from "react";

export default function BugReportPage() {
  const [bugTitle, setBugTitle] = useState("")
  const [description, setDescription] = useState("")
  const [submitted, setSubmitted] = useState(false)

 const handleSubmit: React.ComponentProps<"form">["onSubmit"] = (
  event,
) => {
  event.preventDefault();
    if (!bugTitle.trim() || !description.trim()) {
      alert("Please fill in both the bug title and description.")
      return
    }

    console.log("Bug Title:", bugTitle)
    console.log("Description:", description)

    setSubmitted(true)
  }

  const handleReset = () => {
    setBugTitle("")
    setDescription("")
    setSubmitted(false)
  }

  return (
    <div className={styles.pageContainer}>
      <div className={styles.formCard}>

        <h1>Bug Report</h1>

        <p className={styles.subtitle}>
          Help us improve by reporting bugs you encounter.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Bug Title */}
          <div className={styles.formGroup}>
            <label htmlFor="bugTitle">
              Bug Title
            </label>

            <input
              id="bugTitle"
              type="text"
              value={bugTitle}
              onChange={(e) => setBugTitle(e.target.value)}
              placeholder="Enter bug title"
            />
          </div>

          {/* Description */}
          <div className={styles.formGroup}>
            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={100}
              placeholder="Describe the bug..."
            />

            <div className={styles.characterCount}>
              {description.length}/100 characters
            </div>

            <p className={styles.helperText}>
              Include steps to reproduce, expected behavior, and what
              actually happened.
            </p>
          </div>

          {/* Buttons */}
          <div className={styles.buttonContainer}>

            <button
              type="button"
              className={styles.resetButton}
              onClick={handleReset}
            >
              Reset
            </button>

            <button
              type="submit"
              className={styles.submitButton}
            >
              Submit
            </button>

          </div>

          {/* Success message */}
          {submitted && (
            <p className={styles.successMessage}>
              Bug report submitted successfully!
            </p>
          )}

        </form>
      </div>
    </div>
  )
}