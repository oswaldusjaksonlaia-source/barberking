class Booking < ApplicationRecord
  belongs_to :user
  belongs_to :service
  belongs_to :barber

  STATUSES = %w[pending confirmed in_progress completed cancelled].freeze

  validates :booking_date,  presence: true
  validates :booking_time,  presence: true
  validates :status,        inclusion: { in: STATUSES }
  validates :total_price,   presence: true, numericality: { greater_than: 0 }
  validates :confirmation_code, presence: true, uniqueness: true
  validate  :slot_must_be_available, on: :create
  validate  :booking_date_not_in_past, on: :create

  before_validation :set_total_price, on: :create
  before_validation :generate_confirmation_code, on: :create

  scope :upcoming, -> { where("booking_date >= ?", Date.today).where.not(status: "cancelled") }
  scope :past,     -> { where("booking_date < ?", Date.today) }

  private

  def slot_must_be_available
    return unless barber && booking_date && booking_time
    conflict = Booking
      .where(barber_id: barber_id, booking_date: booking_date, booking_time: booking_time)
      .where.not(status: "cancelled")
      .exists?
    errors.add(:booking_time, "slot ini sudah dipesan") if conflict
  end

  def booking_date_not_in_past
    return unless booking_date
    errors.add(:booking_date, "tidak boleh tanggal lampau") if booking_date < Date.today
  end

  def set_total_price
    self.total_price ||= service&.price
  end

  def generate_confirmation_code
    return if confirmation_code.present?
    loop do
      code = "BC#{SecureRandom.alphanumeric(6).upcase}"
      unless Booking.exists?(confirmation_code: code)
        self.confirmation_code = code
        break
      end
    end
  end
end
