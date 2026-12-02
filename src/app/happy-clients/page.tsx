import Link from "next/link";
import type { Metadata } from "next";
import ElfsightReviews from "@/components/common/ElfsightReviews";
import HappyClientsGallery from "@/components/happy-clients/HappyClientsGallery";
import { fetchStudents } from "@/lib/uva-api";

export const metadata: Metadata = {
  title: "Happy Clients",
  description:
    "Meet the passing stars and happy clients of Uva Driving Course in London. View student photos, pass celebrations, and verified Google reviews.",
};

export default async function HappyClientsPage() {
  const students = await fetchStudents();

  return (
    <>
      {/* 1. Page Title */}
      <section className="page-title">
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/images/background/pagetitle.jpg)" }}
        ></div>
        <div className="auto-container">
          <div className="content-box">
            <h1>
              Happy Clients <br />
              Our Driving School
            </h1>
            <ul className="bread-crumb clearfix">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Happy Clients</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Dynamic Happy Clients (Students API) */}
      <HappyClientsGallery students={students} />

      {/* 3. Live Google Reviews Embed */}
      <ElfsightReviews />
    </>
  );
}
