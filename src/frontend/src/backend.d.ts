import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactSubmission {
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllContactSubmissionsByEmail(): Promise<Array<ContactSubmission>>;
    getContactSubmission(id: string): Promise<ContactSubmission>;
    submitContact(name: string, email: string, subject: string, message: string): Promise<void>;
}
