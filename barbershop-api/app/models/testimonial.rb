class Testimonial < ApplicationRecord
  belongs_to :user
  belongs_to :barber
  belongs_to :service

  validates :rating,  presence: true, numericality: { in: 1..5 }
  validates :comment, presence: true

  scope :approved, -> { where(approved: true) }
end
