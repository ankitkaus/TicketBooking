import { Inngest } from "inngest";
import User from "../models/user.js";

export const inngest = new Inngest({ 
  id: "movies-ticket-booking",
  signingKey: process.env.INNGEST_SIGNING_KEY
});

export const syncUserCreation = inngest.createFunction(
  { id: 'sync-user-from-clerk' },
  { event: 'clerk/user.created' },
  async ({event}) => {
    const { id, first_name, last_name, 
            email_addresses, image_url } = event.data
    await User.create({
      _id: id,
      email: email_addresses[0].email_address,
      name: first_name + ' ' + last_name,
      image: image_url
    })
  }
)

export const syncUserDeletion = inngest.createFunction(
  { id: 'delete-user-with-clerk' },
  { event: 'clerk/user.deleted' },
  async ({event}) => {
    await User.findByIdAndDelete(event.data.id)
  }
)

export const syncUserUpdation = inngest.createFunction(
  { id: 'update-user-from-clerk' },
  { event: 'clerk/user.updated' },
  async ({event}) => {
    const { id, first_name, last_name, 
            email_addresses, image_url } = event.data
    await User.findByIdAndUpdate(id, {
      email: email_addresses[0].email_address,
      name: first_name + ' ' + last_name,
      image: image_url
    })
  }
)

export const functions = [
  syncUserCreation,
  syncUserDeletion,
  syncUserUpdation
];