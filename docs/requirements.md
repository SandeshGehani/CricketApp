# SandeshJoApp – Software Requirements Specification (SRS)

## 1. Purpose
SandeshJoApp is a **personal cricket stats tracker** designed for casual, gully, or ground cricket matches. It allows players to:
* Record matches **ball-by-ball**.
* Track **individual stats** (batting, bowling, fielding).
* **Auto-rotate strikers** based on runs and overs.
* **Work offline** and sync when online.
* **Share matches via links** for live viewing by others.
* Maintain **leaderboards** for top performers.
* Review **match history** and generate scorecards.

## 2. Scope
* **User-friendly mobile app** (React Native) for iOS and Android.
* Works **offline** (gully cricket) and **online** (real-time match sharing).
* **Ball-by-ball scoring** with automatic striker rotation.
* **Match creation without mandatory teams**.
* **Player stats tracking** and personal leaderboards.
* **Match sharing** via unique links; spectators can see scorecard, stats, and live updates.
* Optional **downloadable match summary PDFs**.

## 3. Functional Requirements

### 3.1 Player Management
* **Sign up / Login** via email or Google.
* Profile fields: Name, age, profile picture, Batting style (RHB/LHB), Bowling style.
* Career stats auto-updated.
* Search and add players to matches.

### 3.2 Match Management
* Create match: Title, overs, location, date/time.
* Add participants individually or via teams.
* Toss winner and decision.

### 3.3 Ball-by-Ball Scoring
* Select **striker**, **non-striker**, and **bowler**.
* Record: Runs (0–6), Extras, Wickets.
* **Automatic striker rotation**:
  * Odd runs (1,3,5) → switch striker.
  * Even runs (0,2,4,6) → striker remains.
  * End of over → switch striker.
* Update **live stats**.

### 3.4 Scoreboard / Live Feed
* Live display: Total score, wickets, overs, run rates.
* Ball-by-ball commentary.
* Updates **real-time if online**.

### 3.5 Match Sharing
* Generate unique **shareable link**.
* Spectators can view live updates without login.
* Offline matches sync when shared online.

### 3.6 Player Stats & Leaderboard
* Batting/Bowling stats.
* Leaderboards (Top batsmen/bowlers).

### 3.7 Match History
* View past matches.
* Download match summary as PDF.

## 4. Non-Functional Requirements
* **Mobile-first** (React Native).
* **Offline-first**.
* **Real-time updates**.
* Secure login.

## 5. System Architecture
* **Mobile App**: React Native, Offline DB (SQLite/Realm).
* **Backend**: Node.js + Express / Firebase Functions.
* **Database**: Firebase Firestore (Online), SQLite (Offline).

---

# SandeshJoApp – Product Requirements Document (PRD)

## 1. App Overview
A fun, personal cricket tracker with offline/online support and live sharing.

## 2. Key Features
* Player Registration
* Match Creation
* Ball-by-Ball Scoring
* Live Scoreboard
* Match Sharing
* Player Stats & Leaderboard
* Offline Mode
* Match History

## 3. User Flow
1. Sign up/Login.
2. Create Match -> Add Players.
3. Score Ball-by-Ball.
4. End Match -> Share.

## 4. Technology Stack
* **Frontend**: React Native
* **State**: Redux / Zustand
* **Offline Storage**: SQLite / Realm
* **Backend**: Node.js + Express OR Firebase Functions
* **Online DB**: Firebase Firestore / PostgreSQL
* **Real-Time**: WebSocket / Firebase Realtime DB
* **Auth**: Firebase Auth

## 5. MVP Plan
1. Player registration & profile.
2. Match creation with offline/online support.
3. Ball-by-ball scoring with striker rotation.
4. Live scoreboard & auto-updating stats.
5. Leaderboard.
6. Match sharing link.
7. Offline matches sync.
