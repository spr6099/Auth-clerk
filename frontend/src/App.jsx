import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import {
  RedirectToSignIn,
  SignedIn,
  SignedOut,
  SignIn,
  SignUp,
} from "@clerk/clerk-react";
import AppShell from "./components/AppShell";
import Dashboard from "./pages/Dashboard";
import CreateTodos from "./pages/CreateTodos";
import Todos from "./pages/Todos";
import NotFound from "./pages/Notfound";

const ClerkProtected = ({ children }) => (
  <>
    <SignedIn>{children}</SignedIn>
    <SignedOut>
      <RedirectToSignIn />
    </SignedOut>
  </>
);

const App = () => {
  return (
    <div>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />

        {/* Clerk Auth Pages */}
        <Route
          path="/login"
          element={<SignIn routing="path" path="/login" />}
        />
        <Route
          path="/signup"
          element={<SignUp routing="path" path="/signup" />}
        />

        {/* ------------- Protected Section ------------- */}

        <Route
          path="/app"
          element={
            <ClerkProtected>
              <AppShell />
            </ClerkProtected>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="todos" element={<Todos />} />
          <Route path="create-todos" element={<CreateTodos />} />
        </Route>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </div>
  );
};

export default App;
