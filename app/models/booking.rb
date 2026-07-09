class Booking < ApplicationRecord
  belongs_to :user
  belongs_to :unit
  belongs_to :amenity, optional: true

  validates :user, :unit, presence: true
  validates :booking_date, presence: true
  validates :start_time, :end_time, presence: true
  validates :no_of_people, numericality: { only_integer: true, greater_than: 0 }, allow_blank: true
  validates :status, inclusion: { in: %w[pending confirmed cancelled], allow_blank: true }
end
