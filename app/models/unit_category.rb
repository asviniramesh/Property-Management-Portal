class UnitCategory < ApplicationRecord
  has_many :unit_types, dependent: :destroy

  validates :name, presence: true
end
