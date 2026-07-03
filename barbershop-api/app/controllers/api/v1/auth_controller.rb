module Api
  module V1
    class AuthController < ApplicationController
      before_action :authenticate_user!, only: [:me]

      def register
        user = User.new(register_params)
        if user.save
          token = JwtService.encode(user_id: user.id)
          render json: {
            message: "Registrasi berhasil!",
            token: token,
            user: user.slice(:id, :name, :email, :phone, :role)
          }, status: :created
        else
          render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def login
        user = User.find_by(email: login_params[:email]&.downcase)
        if user&.authenticate(login_params[:password])
          token = JwtService.encode(user_id: user.id)
          render json: {
            message: "Login berhasil!",
            token: token,
            user: user.slice(:id, :name, :email, :phone, :role)
          }
        else
          render json: { error: "Email atau password salah" }, status: :unauthorized
        end
      end

      def me
        render json: {
          user: current_user.slice(:id, :name, :email, :phone, :role)
        }
      end

      private

      def register_params
        params.require(:user).permit(:name, :email, :phone, :password, :password_confirmation)
      end

      def login_params
        params.require(:user).permit(:email, :password)
      end
    end
  end
end