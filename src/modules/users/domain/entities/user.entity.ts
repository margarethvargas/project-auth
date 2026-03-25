export class User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;

  constructor(id: string, name: string, email: string, createdAt: Date) {
    this.id        = id;
    this.name      = name;
    this.email     = email;
    this.createdAt = createdAt;
  }

  // Regla de negocio: el nombre no puede tener menos de 2 caracteres
  updateName(name: string): void {
    if (name.trim().length < 2) {
      throw new Error('El nombre debe tener al menos 2 caracteres');
    }
    this.name = name.trim();
  }
}
