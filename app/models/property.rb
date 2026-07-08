class Property < ApplicationRecord
  has_many :buildings, dependent: :destroy
  validates :code, :name, presence: true
end
