module Api
  module V1
    class BarbersController < ApplicationController
      ALL_SLOTS = %w[
        09:00 09:30 10:00 10:30 11:00 11:30
        13:00 13:30 14:00 14:30 15:00 15:30
        16:00 16:30 17:00 17:30 18:00 18:30
        19:00 19:30 20:00 20:30
      ].freeze

      def index
        barbers = params[:available_only] == "true" ? Barber.available : Barber.all
        render json: { barbers: barbers.ordered }
      end

      def show
        barber = Barber.find_by!(slug: params[:id])
        render json: { barber: barber }
      rescue ActiveRecord::RecordNotFound
        barber = Barber.find(params[:id])
        render json: { barber: barber }
      end

      def availability
        barber  = Barber.find(params[:id])
        date    = Date.parse(params[:date])
        booked  = barber.booked_slots_for(date)
        available = ALL_SLOTS - booked
        render json: {
          barber_id: barber.id,
          date:      date.to_s,
          all_slots: ALL_SLOTS,
          booked:    booked,
          available: available
        }
      rescue Date::Error
        render json: { error: "Format tanggal tidak valid" }, status: :bad_request
      end
    end
  end
end