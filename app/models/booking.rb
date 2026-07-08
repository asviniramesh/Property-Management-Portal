class Booking < ApplicationRecord
  belongs_to :user
  belongs_to :unit
  belongs_to :amenity, optional: true
end
