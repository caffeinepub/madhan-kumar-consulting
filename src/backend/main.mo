import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compareByEmail(sub1 : ContactSubmission, sub2 : ContactSubmission) : Order.Order {
      Text.compare(sub1.email, sub2.email);
    };

    public func compare(sub1 : ContactSubmission, sub2 : ContactSubmission) : Order.Order {
      Int.compare(sub1.timestamp, sub2.timestamp);
    };
  };

  let submissions = Map.empty<Text, ContactSubmission>();

  public shared ({ caller }) func submitContact(name : Text, email : Text, subject : Text, message : Text) : async () {
    let timestamp = Time.now();
    let key = name # timestamp.toText();
    let contactSubmission : ContactSubmission = {
      name;
      email;
      subject;
      message;
      timestamp;
    };
    submissions.add(key, contactSubmission);
  };

  public query ({ caller }) func getContactSubmission(id : Text) : async ContactSubmission {
    switch (submissions.get(id)) {
      case (null) { Runtime.trap("Submission does not exist") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    submissions.values().toArray().sort();
  };

  public query ({ caller }) func getAllContactSubmissionsByEmail() : async [ContactSubmission] {
    submissions.values().toArray().sort(ContactSubmission.compareByEmail);
  };
};
