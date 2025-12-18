import React from 'react'

export default function UserCard({username}) {
  return (
    <div style={{ border: '1px solid #ccc', padding: 10, marginBottom: 8 }}>
      <h2>{username.username}</h2>
      <p>Name: {username.name}</p>
      <p>Email: {username.email}</p>
      <p>Phone: {username.phone}</p>
      <p>City: {username.address.city}</p>
      <p>Website: {username.website}</p>
      <p>Company: {username.company.name}</p>
    </div>
  )
}
