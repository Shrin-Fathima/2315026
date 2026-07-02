const TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzE1MDI2QG5lYy5lZHUuaW4iLCJleHAiOjE3ODI5NzAyOTMsImlhdCI6MTc4Mjk2OTM5MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjM4YTBkNjVkLTM0MjUtNDI2OC1iNGYyLWZlNWJhNWJiN2ZlYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InNocmluIGZhdGhpbWEgdCIsInN1YiI6IjAyMTMzNjYzLWE5NjctNGNkNC1hYWIyLTE0MTZkMzJlNGZiMCJ9LCJlbWFpbCI6IjIzMTUwMjZAbmVjLmVkdS5pbiIsIm5hbWUiOiJzaHJpbiBmYXRoaW1hIHQiLCJyb2xsTm8iOiIyMzE1MDI2IiwiYWNjZXNzQ29kZSI6IkVSelV5eCIsImNsaWVudElEIjoiMDIxMzM2NjMtYTk2Ny00Y2Q0LWFhYjItMTQxNmQzMmU0ZmIwIiwiY2xpZW50U2VjcmV0IjoiSk5NU0tOZ3hZeWp2dmpYWCJ9.L4SLBT8FSArdGeunihS0dHHaBWPzk6XU0_DbBpFDB38";
export async function fetchNotifications(page=1,filter="All") {
  let url=`http://4.224.186.213/evaluation-service/notifications?limit=10&page=${page}`;
  if (filter && filter!=="All"){
    url+=`&notification_type=${filter}`;
  }
  const response=await fetch(url,{
    method:"GET",
    headers:{
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
  });
  if(!response.ok){
    throw new Error("Failed to fetch notifications");
  }
  return await response.json();
}
