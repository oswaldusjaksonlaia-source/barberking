module Api
  module V1
    class BookingsController < ApplicationController
      before_action :authenticate_user!
      before_action :set_booking, only: [:show, :destroy]

      def index
        bookings = current_user.bookings
                               .includes(:service, :barber)
                               .order(booking_date: :desc)
        render json: { bookings: bookings }
      end

      def show
        render json: { booking: @booking }
      end

      def create
        booking = current_user.bookings.new(booking_params)
        if booking.save
          render json: {
            message: "Booking berhasil! Kode: #{booking.confirmation_code}",
            booking: booking
          }, status: :created
        else
          render json: { errors: booking.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        if @booking.user_id != current_user.id
          return render json: { error: "Forbidden" }, status: :forbidden
        end
        @booking.update!(status: "cancelled", cancelled_at: Time.current)
        render json: { message: "Booking dibatalkan" }
      end

      private

      def set_booking
        @booking = Booking.find(params[:id])
      end

      def booking_params
        params.require(:booking).permit(
          :service_id, :barber_id, :booking_date, :booking_time, :notes
        )
      end
    end
  end
end