import { handleContact } from '../lib/handleContact.js'

export const POST = (request) => handleContact(request, process.env)
export const OPTIONS = POST
