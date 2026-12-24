
class ContactApi {
  constructor(request, token = null) {
    this.request = request;
    this.token = token;
  }

  getHeaders() {
    return this.token
      ? { Authorization: `Bearer ${this.token}` }
      : {};
  }

  async login(email, password) {
    return await this.request.post('/users/login', {
      data: { email, password }
    });
  }

  async getContacts() {
    return await this.request.get('/contacts', {
      headers: this.getHeaders()
    });
  }

  async getContact(id) {
    return await this.request.get(`/contacts/${id}`, {
      headers: this.getHeaders()
    });
  }

  async createContact(contactData) {
    return await this.request.post('/contacts', {
      headers: this.getHeaders(),
      data: contactData
    });
  }

  async updateContact(id, contactData) {
    return await this.request.put(`/contacts/${id}`, {
      headers: this.getHeaders(),
      data: contactData
    });
  }

  async deleteContact(id) {
    return await this.request.delete(`/contacts/${id}`, {
      headers: this.getHeaders()
    });
  }
}

module.exports = { ContactApi };
