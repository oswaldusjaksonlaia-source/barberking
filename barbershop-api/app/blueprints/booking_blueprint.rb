class BookingBlueprint < Blueprinter::Base
  identifier :id

  fields :status, :booking_date, :booking_time, :notes,
         :total_price, :confirmation_code, :created_at

  view :extended do
    association :user,    blueprint: UserBlueprint
    association :service, blueprint: ServiceBlueprint
    association :barber,  blueprint: BarberBlueprint
  end
end