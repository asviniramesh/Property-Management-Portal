class Amenity < ApplicationRecord
  belongs_to :unit
  has_many :amenity_attributes, dependent: :destroy
end
