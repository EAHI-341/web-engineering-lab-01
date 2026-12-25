# Authentication Notes

## Session vs JWT

| Question                              | Session                      | JWT                                             |
| ------------------------------------- | ---------------------------- | ----------------------------------------------- |
| Where are user details kept?          | Stored on server/database.   | Carried in token payload.                       |
| Is database checked on every request? | Yes, session is checked.     | Usually no, signature and expiry are checked.   |
| Can server log user out at once?      | Yes, delete the session.     | Not immediately without a revocation mechanism. |
| What can someone read from ticket?    | Random session ID is opaque. | JWT payload is readable, not encrypted.         |

## OAuth and Passkeys

### (a) Does our app see the user's Google password?

No. The user enters their password only on Google's website.

### (b) What is an ID token for?

It proves the user's identity to our application and contains user information.

### (c) What does state protect against?

It protects against CSRF and login request forgery.

### (d) Why is a passkey hard to steal with a fake website?

A passkey is linked to the website's domain, so a fake website cannot use its private key.
