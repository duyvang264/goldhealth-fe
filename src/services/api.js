// Dùng fetch để gọi API backend
export async function getHelloMessage() {
    try {
      const response = await fetch('http://localhost:8080/hello');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      return data.message;
    } catch (error) {
      console.error('Error fetching hello message:', error);
      throw error;
    }
  }
  