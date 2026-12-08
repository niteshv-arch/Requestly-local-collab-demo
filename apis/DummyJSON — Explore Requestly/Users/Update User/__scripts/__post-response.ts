rq.test("user is updated", () => {
  rq.response.to.have.status(200);
  rq.response.to.have.jsonBody("lastName", "Smith");
});