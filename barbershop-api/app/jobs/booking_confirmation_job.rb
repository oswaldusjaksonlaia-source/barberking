class BookingConfirmationJob < ApplicationJob
  queue_as :default

  def perform(booking_id)
    booking = Booking.includes(:user, :service, :barber).find(booking_id)

    # Kirim SMS via Twilio
    client = Twilio::REST::Client.new(
      ENV["TWILIO_ACCOUNT_SID"],
      ENV["TWILIO_AUTH_TOKEN"]
    )

    message = <<~SMS
      Blades & Co. ✂
      Booking DIKONFIRMASI!
      Kode: #{booking.confirmation_code}
      Layanan: #{booking.service.name}
      Barber: #{booking.barber.name}
      Tgl: #{booking.booking_date.strftime("%d %b %Y")} #{booking.booking_time.strftime("%H:%M")}
      Sampai jumpa!
    SMS

    client.messages.create(
      from: ENV["TWILIO_PHONE_NUMBER"],
      to:   booking.user.phone,
      body: message
    )
  rescue => e
    Rails.logger.error "SMS Error: #{e.message}"
  end
end