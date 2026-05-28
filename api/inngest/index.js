import { Inngest } from "inngest";
import User from "../models/User.model.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "NeGo-app" });

//inngest function to save user data to a database
const syncUserCreation = inngest.createFunction(
  { id: "sync-user-from-clerk" },
  { event : 'clerk/user.created'},
  async ({ event }) => {
    const { id, first_name, last_name, email_addresses, image_url } =
      event.data
    let username = email_addresses[0].email_addresses.split('@')[0]

    //check availability of username
    const user = await User.findOne({ username })
    if (user) {
      username = username + Math.floor(Math.random() *10000)
    }
    const userData = {
      _id: id,
      email: email_addresses[0].email_addresses,
      full_name: first_name + " " + last_name,
      profile_picture: image_url,
      username
    }
    await User.create(userData)
  },
);

//Inngest function to updata user data in database
const syncUserUpdataion = inngest.createFunction(
  { id: "updata-user-from-clerk" },
  { event: "clerk/user.updated" },
  async ({ event }) => {
    const { id, first_name, last_name, email_addresses, image_url } =
      event.data;


    const updatedUserData = {
      email: email_addresses[0].email_addresses,
      full_name: first_name + " " + last_name,
      profile_picture: image_url,
    };
    await User.findByIdAndUpdate(id , updatedUserData);
  },
);

//Inngest function to delete user data from database
const syncUserDeletion = inngest.createFunction(
  { id: "delete-user-with-clerk" },
  { event: "clerk/user.delete" },
  async ({ event }) => {
    const { id } =
      event.data;


    await User.findByIdAndDelete(id);
  },
);
// Create an empty array where we'll export future Inngest functions
export const functions = [syncUserCreation, updatedUserData, syncUserDeletion];

