const roleMiddleware = require("../src/middleware/role.middleware");

describe("roleMiddleware", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
  });

  test("returns 401 when the user is not authenticated", () => {
    roleMiddleware(["ADMIN"])(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  test("returns 403 when the user does not have an allowed role", () => {
    req.user = { role: "CITIZEN" };

    roleMiddleware(["ADMIN"])(req, res, next);

    expect(res.status).toHaveBeenCalledWith(403);
    expect(next).not.toHaveBeenCalled();
  });

  test("allows access when the user has an allowed role", () => {
    req.user = { role: "ADMIN" };

    roleMiddleware(["ADMIN"])(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });
});