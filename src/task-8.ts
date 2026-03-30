enum Role {
  Admin,
  User,
  Guest,
}

enum Permision {
  create = "create",
  read = "read",
  update = "update",
  delete = "delete",
}

function getPermissions(role: Role): string[] {
  if (role === Role.Admin) {
    return [
      Permision.create,
      Permision.read,
      Permision.update,
      Permision.delete,
    ];
  } else if (role === Role.User) {
    return [Permision.read, Permision.update];
  } else if (role === Role.Guest) {
    return [Permision.read];
  } else return [];
}

console.log(getPermissions(Role.Guest));
