rq.test("user is created with ID", () => {
  rq.response.to.be.ok;
  const data = rq.response.json();
  rq.expect(data).to.have.property("id");
  rq.expect(data.firstName).to.equal("Alex");
  rq.expect(data.age).to.equal(28);
});