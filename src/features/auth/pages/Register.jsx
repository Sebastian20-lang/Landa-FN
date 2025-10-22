import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [userData, setUserData] = useState({
    document_number: "",
    name: "",
    paternal_lastname: "",
    maternal_lastname: "",
    email: "",
    phone: "",
    user_name: "",
    password: "",
    last_session: new Date().toISOString().split("T")[0],
    account_statement: true,
    document_type_id: 1,
    country_id: 179,
  });

  const { register, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setUserData({
      ...userData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(userData);
      alert("✅ Usuario registrado exitosamente!");
      navigate("/login", {
        replace: true,
        state: { registeredEmail: userData.email },
      });
    } catch (error) {
      console.error("Error:", error);
      if (error.response?.data?.errors) {
        const errorMessages = Object.values(error.response.data.errors).flat();
        alert(`❌ Errores:\n\n${errorMessages.join("\n")}`);
      } else {
        alert(
          `❌ Error: ${
            error.response?.data?.message || "Error al registrar usuario"
          }`
        );
      }
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-700 overflow-hidden px-4 py-16">
      {/* Fondo animado */}
      <div className="absolute inset-0 animate-gradient bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-indigo-500 via-purple-500 to-pink-500 opacity-30 blur-3xl"></div>

      {/* Tarjeta principal */}
      <div className="relative z-10 w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-10 transform transition-all duration-300 hover:scale-[1.02]">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Crear cuenta ✨
          </h1>
          <p className="text-gray-300 text-sm mt-2">
            Completa la información para registrarte
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nombre y apellidos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-200 mb-1"
              >
                Nombre *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={userData.name}
                onChange={handleChange}
                placeholder="Ej: Juan"
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label
                htmlFor="paternal_lastname"
                className="block text-sm font-medium text-gray-200 mb-1"
              >
                Apellido paterno *
              </label>
              <input
                id="paternal_lastname"
                name="paternal_lastname"
                type="text"
                required
                value={userData.paternal_lastname}
                onChange={handleChange}
                placeholder="Ej: Pérez"
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          {/* Apellido materno y documento */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="maternal_lastname"
                className="block text-sm font-medium text-gray-200 mb-1"
              >
                Apellido materno *
              </label>
              <input
                id="maternal_lastname"
                name="maternal_lastname"
                type="text"
                required
                value={userData.maternal_lastname}
                onChange={handleChange}
                placeholder="Ej: García"
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label
                htmlFor="document_number"
                className="block text-sm font-medium text-gray-200 mb-1"
              >
                Documento *
              </label>
              <input
                id="document_number"
                name="document_number"
                type="text"
                required
                value={userData.document_number}
                onChange={handleChange}
                placeholder="Ej: 87654321"
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-200 mb-1"
            >
              Correo electrónico *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={userData.email}
              onChange={handleChange}
              placeholder="usuario@empresa.com"
              className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Nombre de usuario */}
          <div>
            <label
              htmlFor="user_name"
              className="block text-sm font-medium text-gray-200 mb-1"
            >
              Usuario *
            </label>
            <input
              id="user_name"
              name="user_name"
              type="text"
              required
              value={userData.user_name}
              onChange={handleChange}
              placeholder="Ej: jperez"
              className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Teléfono y contraseña */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-200 mb-1"
              >
                Teléfono *
              </label>
              <input
                id="phone"
                name="phone"
                type="text"
                required
                value={userData.phone}
                onChange={handleChange}
                placeholder="Ej: 987654321"
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-200 mb-1"
              >
                Contraseña *
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={userData.password}
                onChange={handleChange}
                placeholder="Mínimo 8 caracteres"
                className="w-full px-4 py-2.5 rounded-lg bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/20 border border-red-400 text-red-200 text-sm px-4 py-2 rounded-lg text-center">
              {error}
            </div>
          )}

          {/* Botón */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-3 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:opacity-90 transition disabled:opacity-60"
          >
            {loading ? "Registrando..." : "Crear cuenta"}
          </button>

          {/* Enlace */}
          <p className="text-center text-sm text-gray-300 mt-6">
            ¿Ya tienes una cuenta?{" "}
            <Link
              to="/login"
              className="font-medium text-indigo-300 hover:text-indigo-200 transition"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </form>
      </div>

      {/* Animación del fondo */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 400% 400%;
          animation: gradient 10s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Register;
