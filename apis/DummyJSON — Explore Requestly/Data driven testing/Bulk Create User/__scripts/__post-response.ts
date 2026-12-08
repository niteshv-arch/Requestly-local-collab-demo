rq.test("user created with CSV data", () => {
  rq.expect(rq.response.code).to.be.within(200, 299);
  const data = rq.response.json();
  rq.expect(data.firstName).to.equal(rq.iterationData.get("firstName"));
  rq.expect(data.lastName).to.equal(rq.iterationData.get("lastName"));
  rq.expect(data.age).to.equal(Number(rq.iterationData.get("age")));
});
