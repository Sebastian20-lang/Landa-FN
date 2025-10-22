import React from "react";
import { useProfile } from "../hooks/useProfile";
import { useAuth } from "../../auth/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { User, Mail, Phone, Globe, Shield, Hash, LogOut } from "lucide-react";

const Profile = () => {
  const { profile, loading, error } = useProfile();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const getInitials = (name = "", paternal = "") =>
    `${name.charAt(0) || ""}${paternal.charAt(0) || ""}`.toUpperCase();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-700">
        <p className="text-white text-lg animate-pulse">Cargando perfil...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-700">
        <div className="bg-red-100/90 border border-red-300 text-red-700 px-5 py-3 rounded-lg shadow-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-700 px-6 py-12">
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden">
        {/* Encabezado decorativo */}
        <div className="absolute top-0 left-0 w-full h-36 bg-gradient-to-r from-slate-700 via-gray-800 to-gray-900 rounded-b-[100px] shadow-inner"></div>

        {/* Contenido principal */}
        <div className="relative z-10 flex flex-col items-center text-center px-8 py-14">
          {/* Avatar */}
          {profile.image_url ? (
            <img
              src={profile.image_url}
              alt="Foto de perfil"
              className="w-28 h-28 rounded-full border-4 border-white shadow-xl object-cover mb-3"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-gray-800 flex items-center justify-center text-white text-3xl font-bold border-4 border-white shadow-xl mb-3">
              {getInitials(profile.name, profile.paternal_lastname)}
            </div>
          )}

          {/* Nombre y Rol */}
          <h2 className="text-2xl font-semibold text-white mt-2">
            {profile.name} {profile.paternal_lastname} {profile.maternal_lastname}
          </h2>
          <p className="text-gray-300 text-sm">{profile.role?.name}</p>

          {/* Línea divisoria */}
          <div className="w-16 h-[2px] bg-gray-500 my-6"></div>

          {/* Información */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left w-full max-w-xl">
            <div className="space-y-3">
              <h3 className="text-gray-200 font-medium mb-2 flex items-center gap-2">
                <User size={18} /> Información Personal
              </h3>
              <div className="bg-white/10 rounded-xl p-4 space-y-3">
                <p className="flex items-center text-gray-100 text-sm">
                  <Mail className="w-4 h-4 mr-2 text-gray-400" /> {profile.email}
                </p>
                <p className="flex items-center text-gray-100 text-sm">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" /> {profile.phone || "No registrado"}
                </p>
                <p className="flex items-center text-gray-100 text-sm">
                  <Shield className="w-4 h-4 mr-2 text-gray-400" /> Usuario: {profile.user_name}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-gray-200 font-medium mb-2 flex items-center gap-2">
                <Globe size={18} /> Información Adicional
              </h3>
              <div className="bg-white/10 rounded-xl p-4 space-y-3">
                <p className="flex items-center text-gray-100 text-sm">
                  <Globe className="w-4 h-4 mr-2 text-gray-400" /> País:{" "}
                  {profile.country?.name || "No disponible"}
                </p>
                <p className="flex items-center text-gray-100 text-sm">
                  <Hash className="w-4 h-4 mr-2 text-gray-400" /> ID: {profile.id}
                </p>
              </div>
            </div>
          </div>

          {/* Botón Logout */}
          <button
            onClick={handleLogout}
            className="mt-10 bg-gradient-to-r from-gray-800 to-slate-700 text-white font-medium px-6 py-2 rounded-lg shadow-md flex items-center gap-2 hover:scale-105 transition"
          >
            <LogOut size={18} /> Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
