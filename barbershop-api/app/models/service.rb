class Service < ApplicationRecord
  has_many :bookings
  has_many :testimonials

  CATEGORIES = %w[haircut beard color treatment package].freeze

  validates :name,     presence: true
  validates :slug,     presence: true, uniqueness: true
  validates :price,    presence: true, numericality: { greater_than: 0 }
  validates :duration, presence: true, numericality: { greater_than: 0 }
  validates :category, inclusion: { in: CATEGORIES }

  before_validation :generate_slug, if: -> { slug.blank? && name.present? }

  scope :active,      -> { where(active: true) }
  scope :popular,     -> { where(popular: true) }
  scope :ordered,     -> { order(:sort_order, :name) }
  scope :by_category, ->(cat) { where(category: cat) if cat.present? }

  def self.search(query)
    return all if query.blank?
    where("name ILIKE ? OR description ILIKE ?", "%#{query}%", "%#{query}%")
  end

  private

  def generate_slug
    self.slug = name.downcase.gsub(/\s+/, "-").gsub(/[^a-z0-9\-]/, "")
  end
end
