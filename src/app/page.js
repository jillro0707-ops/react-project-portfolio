import Image from "next/image";
import JobForm from "./JobForm";

export default function Home() {
  return (
    <main>
      <h1>Job Tracker</h1>
      <JobForm />
    </main>
  );
}
