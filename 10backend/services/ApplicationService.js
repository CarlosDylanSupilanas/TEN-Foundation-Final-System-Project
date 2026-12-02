// 2.3.2 added: service for the admin list of applicants (separate from 3.2.1)
import { getApplicantsWithDetails } from "../models/ApplicationModel.js";

// 2.3.2 added: gets the applicants with their name, email, contact, address and program
export async function getApplicantList() {
  return await getApplicantsWithDetails();
}