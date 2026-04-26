import { useState } from "react";
import Home from "./pages/Home";
import NurseIntake from "./pages/NurseIntake";
import NurseReview from "./pages/NurseReview";
import NurseHistory from "./pages/NurseHistory";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorHistory from "./pages/DoctorHistory";

type MainPage = "home" | "nurse" | "doctor";
type NurseTab = "intake" | "review" | "history";
type DoctorTab = "dashboard" | "history";

export default function App() {
  const [mainPage, setMainPage] = useState<MainPage>("home");
  const [nurseTab, setNurseTab] = useState<NurseTab>("intake");
  const [doctorTab, setDoctorTab] = useState<DoctorTab>("dashboard");

  function goToNurse(tab: NurseTab = "intake") {
    setMainPage("nurse");
    setNurseTab(tab);
  }

  function goToDoctor(tab: DoctorTab = "dashboard") {
    setMainPage("doctor");
    setDoctorTab(tab);
  }

  return (
    <div className="site-shell">
      <header className="top-nav">
        <button className="brand" onClick={() => setMainPage("home")}>
          <span className="brand-mark">✚</span>
          <span>Silent Handover</span>
        </button>

        <nav className="main-nav">
          <button
            className={mainPage === "home" ? "active" : ""}
            onClick={() => setMainPage("home")}
          >
            Home
          </button>

          <button
            className={mainPage === "nurse" ? "active" : ""}
            onClick={() => goToNurse("intake")}
          >
            Nurse
          </button>

          <button
            className={mainPage === "doctor" ? "active" : ""}
            onClick={() => goToDoctor("dashboard")}
          >
            Doctor
          </button>
        </nav>

        <button className="help-button" onClick={() => goToNurse("intake")}>
          Start Handover
        </button>
      </header>

      <main className="site-main">
        {mainPage === "home" && (
          <Home
            onGoToNurse={() => goToNurse("intake")}
            onGoToDoctor={() => goToDoctor("dashboard")}
          />
        )}

        {mainPage === "nurse" && (
          <section className="workspace-layout">
            <aside className="workspace-panel patient-intake-panel">
              <p className="section-label">Nurse workspace</p>

              <h2>Patient intake</h2>

              <p>
                Capture speech, generate SBAR, verify output, and manage previous
                handovers.
              </p>

              <div className="handover-progress">
                <div className={nurseTab === "intake" ? "active" : ""}>
                  <span>01</span>
                  <strong>Capture</strong>
                  <small>Record or type patient story</small>
                </div>

                <div className={nurseTab === "review" ? "active" : ""}>
                  <span>02</span>
                  <strong>Review</strong>
                  <small>Edit AI-generated SBAR</small>
                </div>

                <div className={nurseTab === "history" ? "active" : ""}>
                  <span>03</span>
                  <strong>History</strong>
                  <small>View previous handovers</small>
                </div>
              </div>

              <div className="workspace-tabs">
                <button
                  className={nurseTab === "intake" ? "active" : ""}
                  onClick={() => setNurseTab("intake")}
                >
                  Intake
                </button>

                <button
                  className={nurseTab === "review" ? "active" : ""}
                  onClick={() => setNurseTab("review")}
                >
                  Review
                </button>

                <button
                  className={nurseTab === "history" ? "active" : ""}
                  onClick={() => setNurseTab("history")}
                >
                  History
                </button>
              </div>

              <div className="sidebar-note">
                <strong>Good handovers save time and lives.</strong>
                <span>Review carefully before sharing with the doctor.</span>
              </div>
            </aside>

            <div className="workspace-content">
              {nurseTab === "intake" && (
                <NurseIntake onGoToReview={() => setNurseTab("review")} />
              )}

              {nurseTab === "review" && <NurseReview />}

              {nurseTab === "history" && <NurseHistory />}
            </div>
          </section>
        )}

        {mainPage === "doctor" && (
          <section className="workspace-layout">
            <aside className="workspace-panel doctor-panel doctor-live-panel">
              <p className="section-label">Doctor workspace</p>

              <h2>Live cases</h2>

              <p>
                Receive verified SBAR summaries, acknowledge urgent cases, and
                review handover history.
              </p>

              <div className="handover-progress">
                <div className={doctorTab === "dashboard" ? "active" : ""}>
                  <span>01</span>
                  <strong>Dashboard</strong>
                  <small>View live verified SBARs</small>
                </div>

                <div className={doctorTab === "history" ? "active" : ""}>
                  <span>02</span>
                  <strong>History</strong>
                  <small>Review received handovers</small>
                </div>
              </div>

              <div className="workspace-tabs">
                <button
                  className={doctorTab === "dashboard" ? "active" : ""}
                  onClick={() => setDoctorTab("dashboard")}
                >
                  Dashboard
                </button>

                <button
                  className={doctorTab === "history" ? "active" : ""}
                  onClick={() => setDoctorTab("history")}
                >
                  History
                </button>
              </div>

              <div className="sidebar-note">
                <strong>Verified summaries only.</strong>
                <span>
                  Each case has been reviewed by the nurse before reaching you.
                </span>
              </div>
            </aside>

            <div className="workspace-content">
              {doctorTab === "dashboard" && <DoctorDashboard />}
              {doctorTab === "history" && <DoctorHistory />}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}