class Amenity < ApplicationRecord
  belongs_to :unit
  has_many :amenity_attributes, dependent: :destroy

  validates :unit, presence: true
  validates :name, presence: true
  validates :status, inclusion: { in: %w[active inactive], allow_blank: true }
end
