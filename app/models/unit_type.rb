class UnitType < ApplicationRecord
  belongs_to :unit_category

  validates :name, presence: true
end
