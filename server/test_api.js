fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: "Test", email: "test5@test.com", password: "test", role: "entrepreneur", location: "", skillLevel: "beginner", startupStage: "idea" })
})
.then(async res => {
  console.log('Status Code:', res.status);
  const data = await res.json();
  console.log('Response body:', data);
})
.catch(err => console.error('Fetch error:', err));
