# 🚀 Captive Portal Simulation Dashboard

A modern **React + Vite dashboard** that simulates a real-world **captive portal authentication system** using ACL-based network access control.

This project visually demonstrates how **user authentication controls network access** in public WiFi systems using a fully interactive UI and simulated router CLI.

---

## 🎯 Features

- 🔐 User Authentication Simulation (Login / Logout)
- 🌐 Network Topology Visualization (UserPC, AdminPC, Switch, Router, Server)
- 🔴 Blocked vs 🟢 Allowed Traffic Flow Visualization
- 🖥️ Interactive Router CLI Terminal (supports ACL commands)
- 📊 Live Status Dashboard (ACL state, access control, reachability)
- 📜 Activity Log with real-time updates
- ⚡ Request Simulation (blocked vs allowed requests)
- 🎨 Modern UI with Tailwind CSS

---

## 🧠 How It Works

### 🔴 Before Login
- UserPC is **Not Authenticated**
- Router ACL = **DENY**
- Portal Server = **Blocked**

### 🟢 After Login
- UserPC is **Authenticated**
- Router ACL = **PERMIT**
- Portal Server = **Reachable**

AdminPC remains allowed at all times.

---

## 🖥️ Router CLI Simulation

The dashboard includes a simulated router terminal supporting commands like:

```bash
enable
configure terminal
access-list 100 deny ip host 192.168.1.10 host 192.168.2.100
access-list 100 permit ip host 192.168.1.10 host 192.168.2.100
show status
show acl
login userpc
logout userpc
